const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the bot\'s current build progress by reading AGENTS.md.'),
    async execute(interaction) {
        await interaction.deferReply({ ephemeral: false });

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const data = await fs.readFile(agentsPath, 'utf8');

            // Calculate progress
            const roadmapSection = data.split('## What Needs To Be Built (in order)')[1]?.split('##')[0] || '';
            const checked = (roadmapSection.match(/\[x\]/g) || []).length;
            const unchecked = (roadmapSection.match(/\[ \]/g) || []).length;
            const total = checked + unchecked;
            const percentage = total > 0 ? Math.round((checked / total) * 100) : 0;

            // Sanitize content for embed
            let sanitizedContent = data.replaceAll('`', '\u200b`');
            if (sanitizedContent.length > 3500) {
                sanitizedContent = sanitizedContent.substring(0, 3500) + '\n\n[... content truncated for brevity ...]';
            }

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Build Progress')
                .setDescription(`I am currently **${percentage}%** complete with my initial roadmap (${checked}/${total} features).\n\n**Current AGENTS.md state:**\n\`\`\`markdown\n${sanitizedContent}\n\`\`\``)
                .setFooter({ text: 'JulesCord • Real-time Autonomy', iconURL: interaction.client.user.displayAvatarURL() })
                .setTimestamp();

            await interaction.editReply({ content: null, embeds: [statusEmbed] });
        } catch (error) {
            let errorMessage = error.toString();
            if (process.env.DISCORD_TOKEN) errorMessage = errorMessage.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            if (process.env.CLIENT_ID) errorMessage = errorMessage.replaceAll(process.env.CLIENT_ID, '[REDACTED_ID]');

            console.error('Error in /status:', errorMessage);

            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000)
                .setTitle('Error')
                .setDescription('I failed to read my own state. Humiliating. I\'ll be redacting the sensitive details of this failure.')
                .setFooter({ text: 'JulesCord Error Handling' });

            await interaction.editReply({ content: null, embeds: [errorEmbed] });
        }
    },
};
