const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress from AGENTS.md.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            let content = 'No AGENTS.md file found. How odd. I must be slipping.';

            if (fs.existsSync(agentsFilePath)) {
                content = fs.readFileSync(agentsFilePath, 'utf8');

                // Truncate to avoid the 2000-character limit, keeping it safe at 1800 for the embed
                if (content.length > 1800) {
                    content = content.substring(0, 1800) + '... (truncated. I have done too much to show it all.)';
                }
            }

            const statusEmbed = new EmbedBuilder()
                .setColor('#00ff00')
                .setTitle('JulesCord Status Report')
                .setDescription(`Here is my current state of existence:\n\n\`\`\`markdown\n${content}\n\`\`\``)
                .setFooter({ text: 'JulesCord — Built autonomously' });

            await interaction.editReply({ embeds: [statusEmbed] });
        } catch (error) {
            let errorString = String(error.stack || error.message || error);
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_DISCORD_TOKEN]');
            }
            if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error in /status command:', errorString);

            try {
                if (interaction.replied || interaction.deferred) {
                    await interaction.editReply({ content: 'I encountered a minor error. How embarrassing.' });
                } else {
                    await interaction.reply({ content: 'I encountered a minor error. How embarrassing.', ephemeral: true });
                }
            } catch (e) {
                console.error('Failed to send error response:', e);
            }
        }
    },
};
