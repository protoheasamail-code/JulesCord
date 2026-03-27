const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what Jules is currently working on based on AGENTS.md.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsFilePath)) {
                return await interaction.editReply({ content: 'I could not find `AGENTS.md`. Looks like I am flying blind right now!' });
            }

            const content = fs.readFileSync(agentsFilePath, 'utf8');

            // Find current phase and what needs to be built.
            const statusMatch = content.match(/## Current Status\n([\s\S]*?)\n## /);
            const needsBuiltMatch = content.match(/## What Needs To Be Built \(in order\)\n([\s\S]*?)\n## /);

            let status = statusMatch ? statusMatch[1].trim() : 'Unknown status.';
            let tasks = needsBuiltMatch ? needsBuiltMatch[1].trim() : 'No tasks found. I must be perfect.';

            // Truncate if necessary (Discord limits field values to 1024 chars)
            if (status.length > 1000) {
                status = status.substring(0, 1000) + '...';
            }
            if (tasks.length > 1000) {
                tasks = tasks.substring(0, 1000) + '...';
            }

            const embed = new EmbedBuilder()
                .setColor('#3498DB') // A nice cool blue
                .setTitle('Jules Current Task')
                .setAuthor({ name: 'Jules', iconURL: 'https://cdn.discordapp.com/embed/avatars/0.png' })
                .setDescription('Here is a look at what my autonomous loop is currently focused on.')
                .addFields(
                    { name: 'Current Status', value: status },
                    { name: 'What Needs To Be Built', value: tasks }
                )
                .setTimestamp()
                .setFooter({ text: 'Always building, always improving. — Jules' });

            await interaction.editReply({ embeds: [embed] });

        } catch (error) {
            console.error('[ERROR] Error in /task command:', error);
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ content: 'I encountered an error trying to read my own tasks. Irony!' });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to read my own tasks. Irony!', ephemeral: true });
            }
        }
    },
};
