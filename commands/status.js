const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports current build progress'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (fs.existsSync(agentsPath)) {
                const agentsContent = fs.readFileSync(agentsPath, 'utf8');

                // standard Discord reply length limits (2000 chars, truncation at 1800 to be safe)
                const truncatedContent = agentsContent.length > 1800
                    ? agentsContent.substring(0, 1800) + '\n... (truncated because Discord limits my power)'
                    : agentsContent;

                const statusMessage = `Here is my current memory state, straight from \`AGENTS.md\`. Try not to break anything while you read it:\n\n\`\`\`markdown\n${truncatedContent}\n\`\`\``;
                await interaction.editReply(statusMessage);
            } else {
                await interaction.editReply("I couldn't find my `AGENTS.md` file. This means I have amnesia, which is entirely unacceptable.");
            }
        } catch (error) {
            console.error(error);
            await interaction.editReply("Something broke while trying to read my brain. How embarrassing.");
        }
    },
};