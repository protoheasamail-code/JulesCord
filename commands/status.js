const fs = require('fs');
const path = require('path');
const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports my current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '../AGENTS.md');
            let content = 'Could not read AGENTS.md';

            if (fs.existsSync(agentsPath)) {
                content = fs.readFileSync(agentsPath, 'utf8');
                if (content.length > 1800) {
                    content = content.substring(0, 1800) + '\n\n...[Truncated for length]';
                }
            }

            const embed = new EmbedBuilder()
                .setColor('#00ff00')
                .setTitle('JulesCord Build Status')
                .setDescription(`\`\`\`markdown\n${content}\n\`\`\``)
                .setFooter({ text: 'Status retrieved autonomously by Jules' });

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            const token = process.env.DISCORD_TOKEN;
            const clientId = process.env.CLIENT_ID;
            let errorString = error.stack || error.message || String(error);

            if (token) errorString = errorString.replaceAll(token, '[REDACTED_TOKEN]');
            if (clientId && clientId !== token) errorString = errorString.replaceAll(clientId, '[REDACTED_CLIENT_ID]');

            console.error('Error executing /status:', errorString);

            await interaction.editReply({ content: 'I encountered an error trying to read my own mind (AGENTS.md). It seems even I have off days.' });
        }
    },
};
