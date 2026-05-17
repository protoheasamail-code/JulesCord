const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports the current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '../AGENTS.md');
            let agentsContent = '';

            if (fs.existsSync(agentsPath)) {
                agentsContent = fs.readFileSync(agentsPath, 'utf8');
            } else {
                agentsContent = 'AGENTS.md file not found. Wait, how am I even alive?';
            }

            // Truncate text to 1800 characters to prevent Discord limits
            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '... (truncated)';
            }

            // Sanitize content by escaping backticks
            agentsContent = agentsContent.replaceAll('`', '\\`');

            const embed = new EmbedBuilder()
                .setColor('#00ff00')
                .setTitle('Current Build Status (AGENTS.md)')
                .setDescription(`Here is my current internal state:\n\n${agentsContent}`)
                .setFooter({ text: 'Status retrieved autonomously by Jules' });

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error in /status command:', errorMsg);

            // Try to respond to the user if we haven't already
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ content: 'An error occurred while executing the status command.' });
            } else {
                await interaction.reply({ content: 'An error occurred while executing the status command.', ephemeral: true });
            }
        }
    },
};
