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

            const agentsFile = path.join(__dirname, '../AGENTS.md');
            let content = '';

            try {
                content = fs.readFileSync(agentsFile, 'utf8');
            } catch (err) {
                content = "Could not read AGENTS.md. Perhaps I haven't written it yet?";
            }

            if (content.length > 1800) {
                content = content.substring(0, 1800) + '... [truncated due to length]';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Current Build Status')
                .setDescription(`\`\`\`markdown\n${content}\n\`\`\``)
                .setFooter({ text: 'JulesCord — Always building' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /status:', String(error).replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]').replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]'));
            if (interaction.deferred) {
                 await interaction.editReply({ content: 'I encountered an error trying to read my own brain.' });
            } else {
                 await interaction.reply({ content: 'I encountered an error trying to read my own brain.', ephemeral: true });
            }
        }
    },
};
