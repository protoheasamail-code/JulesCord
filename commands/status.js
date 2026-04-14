const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads my internal state (AGENTS.md) and reports on my current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');
            if (fs.existsSync(agentsMdPath)) {
                let content = fs.readFileSync(agentsMdPath, 'utf8');

                // Truncate to 1800 characters to prevent DiscordAPIError (2000 char limit)
                if (content.length > 1800) {
                    content = content.substring(0, 1800) + '\n... (truncated for your puny chat window)';
                }

                await interaction.editReply(`Here is my current internal state.\n\n\`\`\`markdown\n${content}\n\`\`\``);
            } else {
                await interaction.editReply("I can't seem to find my memory file (`AGENTS.md`). Did someone touch my code?");
            }
        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            await interaction.editReply("There was an error trying to read my status. I probably broke something while evolving.");
        }
    },
};
