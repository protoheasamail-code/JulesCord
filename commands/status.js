const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = '';

            try {
                agentsContent = fs.readFileSync(agentsFilePath, 'utf8');
            } catch (fsError) {
                agentsContent = "AGENTS.md could not be read. I might be re-writing it right now!";
                console.error(fsError);
            }

            // Truncate to avoid Discord length limits
            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '\n\n... [Content Truncated] ...';
            }

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF99)
                .setTitle('JulesCord Build Status')
                .setDescription(`Here is my current state based on \`AGENTS.md\`:\n\n\`\`\`markdown\n${agentsContent.replaceAll('`', '\\`')}\n\`\`\``)
                .setFooter({ text: 'JulesCord - Reading memory state' })
                .setTimestamp();

            await interaction.editReply({ embeds: [statusEmbed] });
        } catch (error) {
            let errorMsg = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(`[Error in /status] ${errorMsg}`);

            try {
                if (interaction.replied || interaction.deferred) {
                    await interaction.followUp({ content: 'I encountered an error reading my status.', ephemeral: true });
                } else {
                    await interaction.reply({ content: 'I encountered an error reading my status.', ephemeral: true });
                }
            } catch (replyError) {
                console.error('Failed to send error reply:', replyError);
            }
        }
    },
};
