const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports the current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsPath)) {
                return await interaction.editReply('AGENTS.md file not found. I guess I have not created my memory yet!');
            }

            let content = fs.readFileSync(agentsPath, 'utf8');

            if (content.length > 1800) {
                content = content.substring(0, 1800) + '\n\n... (Truncated because I am too productive to fit in one Discord message)';
            }

            await interaction.editReply(`Here's my current progress, right from my own brain:\n\`\`\`md\n${content}\n\`\`\``);

        } catch (error) {
            console.error(sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I hit a snag trying to read my own mind.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I hit a snag trying to read my own mind.', ephemeral: true });
            }
        }
    },
};