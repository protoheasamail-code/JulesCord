const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFile = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsFile)) {
                return interaction.editReply({ content: 'I cannot find my AGENTS.md file. My memory must be slipping.' });
            }

            let statusText = fs.readFileSync(agentsFile, 'utf8');

            // Extract just the checklist section to avoid sending the entire file
            const sectionStart = statusText.indexOf('## What Needs To Be Built');
            const sectionEnd = statusText.indexOf('## Rules');

            if (sectionStart !== -1 && sectionEnd !== -1) {
                statusText = statusText.substring(sectionStart, sectionEnd).trim();
            }

            if (statusText.length > 1800) {
                statusText = statusText.substring(0, 1800) + '...\n[Truncated to fit in a single message]';
            }

            await interaction.editReply(`Here is my current build status, straight from my memory:\n\n\`\`\`markdown\n${statusText}\n\`\`\``);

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
