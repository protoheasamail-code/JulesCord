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
                return await interaction.reply({ content: 'AGENTS.md not found. This is... unexpected.', ephemeral: true });
            }

            const content = fs.readFileSync(agentsPath, 'utf8');

            // Progress Calculation
            const roadmapSection = content.split('## What Needs To Be Built (in order)')[1] || '';
            const totalItems = (roadmapSection.match(/\[[x ]\]/g) || []).length;
            const completedItems = (roadmapSection.match(/\[x\]/g) || []).length;
            const progress = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            // Sanitize content for discord code block
            let description = content.slice(0, 1500);
            if (content.length > 1500) description += '...';
            description = '```markdown\n' + description.replaceAll('`', '\u200b`') + '\n```';

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Project Status: JulesCord')
                .setDescription(`I am ${progress}% complete with my mission.\n\n${description}`)
                .addFields(
                    { name: 'Progress', value: `${completedItems} / ${totalItems} features built`, inline: true },
                    { name: 'Iteration', value: '2', inline: true }
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' });

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            const errorMessage = 'There was an error while executing this command!';
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: errorMessage });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
