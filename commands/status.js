const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress of JulesCord.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(process.cwd(), 'AGENTS.md');
            if (!fs.existsSync(agentsPath)) {
                return await interaction.reply({ content: 'AGENTS.md not found. Progress is a mystery.', ephemeral: true });
            }

            const agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Logic to calculate progress
            // Split at the roadmap section
            const roadmapPart = agentsContent.split('## What Needs To Be Built (in order)')[1];
            if (!roadmapPart) {
                return await interaction.reply({ content: 'Roadmap section not found in AGENTS.md.', ephemeral: true });
            }

            // Find all checklist items [ ] or [x]
            const totalItemsMatch = roadmapPart.match(/\[[x ]\]/g);
            const completedItemsMatch = roadmapPart.match(/\[x\]/g);

            const total = totalItemsMatch ? totalItemsMatch.length : 0;
            const completed = completedItemsMatch ? completedItemsMatch.length : 0;
            const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

            // Sanitize backticks for Discord code block
            const sanitizedContent = agentsContent.slice(0, 3800).replaceAll('`', '\u200b`');

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Build Status')
                .setDescription(`I am currently **${percentage}%** complete with my initial roadmap.\n\n` + '```markdown\n' + sanitizedContent + (agentsContent.length > 3800 ? '\n... (truncated)' : '') + '\n```')
                .addFields(
                    { name: 'Completed Tasks', value: `${completed}`, inline: true },
                    { name: 'Total Tasks', value: `${total}`, inline: true },
                    { name: 'Progress', value: `${percentage}%`, inline: true }
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' });

            await interaction.reply({ embeds: [statusEmbed] });
        } catch (error) {
            console.error(error);
            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000)
                .setTitle('Error')
                .setDescription('There was an error while executing this command!');

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ embeds: [errorEmbed], ephemeral: true });
            } else {
                await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
            }
        }
    },
};
