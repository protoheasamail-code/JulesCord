const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress of JulesCord by reading AGENTS.md.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let progressReport = 'I couldn\'t find my mission logs. How embarrassing.';
            let percentage = 0;

            if (fs.existsSync(agentsPath)) {
                const content = fs.readFileSync(agentsPath, 'utf8');

                // Extract the roadmap section
                const roadmapMatch = content.match(/## What Needs To Be Built \(in order\)([\s\S]*?)##/);
                if (roadmapMatch) {
                    const roadmap = roadmapMatch[1];
                    const totalItems = (roadmap.match(/\[[x ]\]/g) || []).length;
                    const completedItems = (roadmap.match(/\[x\]/g) || []).length;

                    if (totalItems > 0) {
                        percentage = Math.round((completedItems / totalItems) * 100);
                        progressReport = `I have completed **${completedItems}** out of **${totalItems}** roadmap items (**${percentage}%**).\n\nBelow is a snippet of my progress:\n\n` +
                            roadmap.trim().split('\n').slice(0, 10).join('\n').replaceAll('`', '\u200b`');
                    }
                }
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Build Status')
                .setDescription(progressReport)
                .addFields(
                    { name: 'Completion', value: `${percentage}%`, inline: true },
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' });

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            const errorMessage = 'There was an error while executing this command!';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
