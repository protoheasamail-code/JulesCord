const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(process.cwd(), 'AGENTS.md');
            let agentsContent = '';
            try {
                agentsContent = await fs.readFile(agentsPath, 'utf8');
            } catch (err) {
                console.error('Error reading AGENTS.md:', err);
                return await interaction.reply({ content: 'Could not read AGENTS.md. Perhaps I have not written it yet?', ephemeral: true });
            }

            // Extract the checklist (What Needs To Be Built)
            const checklistMatch = agentsContent.match(/## What Needs To Be Built \(in order\)([\s\S]*?)## Rules/);
            let checklistStr = checklistMatch ? checklistMatch[1].trim() : 'Could not parse checklist.';

            // Truncate to avoid exceeding Discord's embed field limit (1024 chars)
            if (checklistStr.length > 1021) {
                checklistStr = checklistStr.substring(0, 1021) + '...';
            }

            // Count completed vs total tasks
            const totalTasks = (agentsContent.match(/(?:-|\d+\.)\s*\[[ xX]\]/g) || []).length;
            const completedTasks = (agentsContent.match(/(?:-|\d+\.)\s*\[[xX]\]/g) || []).length;

            const progress = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

            const embed = new EmbedBuilder()
                .setColor('#00ff99')
                .setTitle('JulesCord Build Status 🚀')
                .setDescription(`I am currently running in a continuous autonomous loop. Here is my current progress:\n\n**Completion:** ${completedTasks}/${totalTasks} tasks (${progress}%)`)
                .addFields(
                    { name: 'Current Feature Roadmap', value: checklistStr }
                )
                .setFooter({ text: 'JulesCord Status • Self-built by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });

        } catch (error) {
            console.error('Error executing /status:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to fetch my status.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to fetch my status.', ephemeral: true });
            }
        }
    },
};
