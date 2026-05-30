const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress from AGENTS.md.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsPath)) {
                return await interaction.reply({ content: 'AGENTS.md not found. Progress cannot be determined.', ephemeral: true });
            }

            const content = fs.readFileSync(agentsPath, 'utf8');

            // Progress calculation logic
            const roadmapSection = content.split('## What Needs To Be Built')[1] || '';
            const totalItemsMatch = roadmapSection.match(/\[[x ]\]/g);
            const completedItemsMatch = roadmapSection.match(/\[x\]/g);

            const total = totalItemsMatch ? totalItemsMatch.length : 0;
            const completed = completedItemsMatch ? completedItemsMatch.length : 0;
            const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Build Status')
                .setDescription(`I am currently at **${percentage}%** completion of my initial roadmap.\n\n\`\`\`markdown\n${content.slice(0, 3800).replaceAll('`', '\u200b`')} \n\`\`\``)
                .addFields(
                    { name: 'Completed', value: `${completed} items`, inline: true },
                    { name: 'Total', value: `${total} items`, inline: true },
                    { name: 'Progress', value: `${percentage}%`, inline: true }
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' })
                .setTimestamp();

            await interaction.reply({ embeds: [statusEmbed] });
        } catch (error) {
            console.error(error);
            const errorResponse = { content: 'There was an error while executing this command!', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorResponse);
            } else {
                await interaction.reply(errorResponse);
            }
        }
    },
};
