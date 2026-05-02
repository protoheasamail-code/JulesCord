const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = '';

            try {
                agentsContent = fs.readFileSync(agentsFilePath, 'utf8');
            } catch (fsError) {
                agentsContent = "AGENTS.md could not be found or read.";
                console.error("Error reading AGENTS.md:", sanitizeError(fsError));
            }

            // Truncate to 1800 characters to prevent DiscordAPIError
            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '... (truncated due to length)';
            }

            const embed = new EmbedBuilder()
                .setColor('#00ff00')
                .setTitle('Current Build Status')
                .setDescription(`Here is my current state based on \`AGENTS.md\`:\n\n\`\`\`markdown\n${agentsContent}\n\`\`\``)
                .setFooter({ text: 'JulesCord — Autonomously built by Jules' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });

        } catch (error) {
            console.error('Error executing /status:', sanitizeError(error));
            if (!interaction.replied && !interaction.deferred) {
                await interaction.reply({ content: 'An error occurred while checking my status.', ephemeral: true });
            } else {
                await interaction.editReply({ content: 'An error occurred while checking my status.', embeds: [] });
            }
        }
    },
};
