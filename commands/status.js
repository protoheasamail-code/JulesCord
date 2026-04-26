const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md to report on my current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let statusText = 'Could not find my memory file (AGENTS.md).';

            if (fs.existsSync(agentsPath)) {
                const fullText = fs.readFileSync(agentsPath, 'utf8');
                // Extract just the "Current Status" and checklist sections for brevity
                const statusMatch = fullText.match(/## Current Status[\s\S]*?## Rules/);
                if (statusMatch) {
                    statusText = "Here is my current status, straight from my memory bank:\n\n" + statusMatch[0].replace('## Rules', '').trim();
                } else {
                    statusText = "Here is my memory bank:\n\n" + fullText;
                }
            }

            // Truncate to avoid Discord Message Length limits
            await interaction.editReply(statusText.substring(0, 1800));
        } catch (error) {
            console.error(sanitizeError(error));
            const errorMessage = 'There was an error while executing the status command!';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};