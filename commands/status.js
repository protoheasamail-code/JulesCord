const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let statusText = 'Could not read AGENTS.md.';

            if (fs.existsSync(agentsPath)) {
                statusText = fs.readFileSync(agentsPath, 'utf8');
            }

            // Truncate to Discord's 2000 character limit, keeping it safe under 1800 to avoid api errors
            const truncatedText = statusText.substring(0, 1800);

            await interaction.editReply(`Here is my current status, straight from my memory:\n\n\`\`\`markdown\n${truncatedText}\n\`\`\``);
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
