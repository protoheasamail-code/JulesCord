const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress by reading AGENTS.md.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = '';

            if (fs.existsSync(agentsPath)) {
                content = fs.readFileSync(agentsPath, 'utf8');
                // Truncate to avoid Discord Message length limits
                if (content.length > 1800) {
                    content = content.substring(0, 1800) + '... (truncated)';
                }
            } else {
                content = 'AGENTS.md file not found. Wait, I must be missing my memory!';
            }

            await interaction.editReply(`Here is my current build status:\n\`\`\`markdown\n${content}\n\`\`\``);

        } catch (error) {
            console.error(sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
