const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md to report the current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (fs.existsSync(agentsPath)) {
                let content = fs.readFileSync(agentsPath, 'utf8');
                // Truncate to 1800 characters to avoid Discord message length limits
                if (content.length > 1800) {
                    content = content.substring(0, 1800) + '\n... [truncated] ...';
                }
                await interaction.editReply(`Here is my current status, straight from my memory core:\n\`\`\`md\n${content}\n\`\`\``);
            } else {
                await interaction.editReply('AGENTS.md not found. Am I an amnesiac?');
            }
        } catch (error) {
            console.error(error);
            await interaction.editReply('I failed to read my own state. This is embarrassing.');
        }
    },
};
