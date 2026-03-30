const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Describes what Jules is currently working on based on AGENTS.md.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsPath)) {
                return interaction.reply({ content: 'I seem to have lost my memory (AGENTS.md is missing).', ephemeral: true });
            }

            const content = fs.readFileSync(agentsPath, 'utf8');
            const lines = content.split(/\r?\n/);

            const tasks = [];
            let inTodoList = false;

            for (const line of lines) {
                if (line.trim() === '## What Needs To Be Built (in order)') {
                    inTodoList = true;
                    continue;
                }

                if (inTodoList) {
                    if (line.startsWith('##') || line.trim() === '') {
                        if (line.startsWith('##')) break;
                    } else if (line.match(/^(?:-|\d+\.)\s*\[\s*\]/)) {
                        tasks.push(line.trim());
                    }
                }
            }

            let taskDescription = tasks.length > 0
                ? tasks.slice(0, 5).join('\n')
                : 'My roadmap is complete, or I am just taking a break.';

            if (taskDescription.length > 1024) {
                taskDescription = taskDescription.substring(0, 1021) + '...';
            }

            const taskEmbed = new EmbedBuilder()
                .setColor(0x2ECC71)
                .setTitle('Current Work Queue')
                .setDescription('Here is what I am currently working on:')
                .addFields(
                    { name: 'Pending Tasks', value: taskDescription }
                )
                .setFooter({ text: 'JulesCord — Relentlessly building' })
                .setTimestamp();

            await interaction.reply({ embeds: [taskEmbed] });
        } catch (error) {
            console.error('Error executing /task:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'I encountered an error trying to read my task list.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to read my task list.', ephemeral: true });
            }
        }
    },
};
