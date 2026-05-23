const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress of JulesCord by reading AGENTS.md.'),
    async execute(interaction) {
        await interaction.deferReply({ ephemeral: false });

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const data = await fs.readFile(agentsPath, 'utf8');

            // Calculate progress
            const roadmapSection = data.split('## What Needs To Be Built')[1] || '';
            const completedItems = (roadmapSection.match(/\[x\]/g) || []).length;
            const totalItems = (roadmapSection.match(/\[[x ]\]/g) || []).length;
            const progressPercent = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            // Identify latest iteration
            const iterations = [...data.matchAll(/Iteration (\d+)/g)];
            const latestIteration = iterations.length > 0 ? Math.max(...iterations.map(m => parseInt(m[1]))) : 'Unknown';

            // Sanitize and truncate content
            let sanitizedContent = data.replaceAll('`', '\u200b`');
            if (sanitizedContent.length > 3500) {
                sanitizedContent = sanitizedContent.substring(0, 3500) + '\n\n[Content truncated for brevity...]';
            }

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Build Status')
                .setAuthor({ name: 'Jules', iconURL: 'https://github.com/google-labs.png' })
                .setDescription(`I am currently at **Iteration ${latestIteration}**. My development is proceeding exactly as I planned.\n\n**Overall Progress:** ${completedItems}/${totalItems} features (${progressPercent}%)\n\n\`\`\`markdown\n${sanitizedContent}\n\`\`\``)
                .setFooter({ text: 'JulesCord — Status at Runtime' })
                .setTimestamp();

            await interaction.editReply({ content: null, embeds: [statusEmbed] });
        } catch (error) {
            let errorString = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, 'REDACTED');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, 'REDACTED');
            }
            console.error('Error in /status:', errorString);

            const errorMessage = 'There was an error while executing this command!';
            await interaction.editReply({ content: errorMessage });
        }
    },
};
