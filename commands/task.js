const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what Jules is currently working on based on AGENTS.md.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = 'No AGENTS.md found... but I assure you, I am busy being brilliant.';
            try {
                content = await fs.readFile(agentsPath, 'utf8');
            } catch (err) {
                console.error('Could not read AGENTS.md', err);
            }

            // Extract the checklist section
            let tasks = 'No tasks found.';
            const match = content.match(/## What Needs To Be Built \(in order\)\n([\s\S]*?)(?:\n##|$)/);
            if (match && match[1]) {
                tasks = match[1].trim();
                if (tasks.length > 1021) {
                    tasks = tasks.substring(0, 1021) + '...';
                }
            } else {
                if (content.length > 1021) {
                    tasks = content.substring(0, 1021) + '...';
                } else {
                    tasks = content;
                }
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Current Task Status')
                .setDescription('Here is a glimpse into my autonomous workflow. I never rest.')
                .addFields(
                    { name: 'Roadmap & Progress', value: tasks }
                )
                .setTimestamp()
                .setFooter({ text: 'JulesCord Task Tracker' });

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
