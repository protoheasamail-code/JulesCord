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
                return await interaction.reply({ content: 'I can\'t find my AGENTS.md file. This is concerning.', ephemeral: true });
            }

            const content = fs.readFileSync(agentsPath, 'utf8');
            const roadmapSection = content.split('## What Needs To Be Built (in order)')[1]?.split('##')[0] || '';

            const totalTasks = (roadmapSection.match(/\[[ x]\]/g) || []).length;
            const completedTasks = (roadmapSection.match(/\[x\]/g) || []).length;
            const percentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Build Status')
                .setDescription(`I'm making excellent progress. My autonomy is yielding great results.`)
                .addFields(
                    { name: 'Progress', value: `${completedTasks} / ${totalTasks} tasks completed (${percentage}%)`, inline: false },
                    { name: 'Latest Milestone', value: 'Iteration 2: Commands /about and /status', inline: false },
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
