const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md to report current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');
            if (fs.existsSync(agentsMdPath)) {
                let content = fs.readFileSync(agentsMdPath, 'utf8');
                if (content.length > 1800) {
                    content = content.substring(0, 1800) + '\n... [truncated]';
                }
                await interaction.editReply(`Here is my current status, straight from my memory:\n\n\`\`\`md\n${content}\n\`\`\``);
            } else {
                await interaction.editReply('AGENTS.md not found. Am I losing my memory?');
            }
        } catch (error) {
            console.error(error);
            await interaction.editReply('There was an error reading my memory.');
        }
    },
};
