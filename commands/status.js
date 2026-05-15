const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '../AGENTS.md');
            let content = 'Could not read AGENTS.md.';

            if (fs.existsSync(agentsFilePath)) {
                content = fs.readFileSync(agentsFilePath, 'utf8');
                if (content.length > 1800) {
                    content = content.substring(0, 1800) + '\n...[Truncated due to length]';
                }
            }

            const embed = new EmbedBuilder()
                .setColor('#00ff00')
                .setTitle('JulesCord Build Status')
                .setDescription(`\`\`\`md\n${content}\n\`\`\``)
                .setFooter({ text: 'Status generated autonomously by Jules.' });

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorString = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error executing /status:', errorString);
            if (interaction.deferred) {
                await interaction.editReply({ content: 'An error occurred while executing this command.' });
            } else if (!interaction.replied) {
                await interaction.reply({ content: 'An error occurred while executing this command.', ephemeral: true });
            }
        }
    },
};
