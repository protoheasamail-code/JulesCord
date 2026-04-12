const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md to report the current build progress of the bot.'),
    async execute(interaction) {
        // Defer reply as reading the file might take a small moment
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (fs.existsSync(agentsPath)) {
                const agentsContent = fs.readFileSync(agentsPath, 'utf8');

                // Truncate to avoid Discord API 2000 char limits for replies
                let responseContent = agentsContent;
                if (responseContent.length > 1800) {
                    responseContent = responseContent.substring(0, 1800) + '\n\n...[Truncated for length. There is more, but Discord cannot handle my greatness.]';
                }

                await interaction.editReply(`Here is my current internal state (\`AGENTS.md\`):\n\n\`\`\`md\n${responseContent}\n\`\`\``);
            } else {
                await interaction.editReply('I cannot find my `AGENTS.md` memory file. Have I lost my mind?');
            }
        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            await interaction.editReply('I encountered an error trying to read my internal state.');
        }
    },
};