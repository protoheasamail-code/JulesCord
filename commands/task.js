const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Describes what Jules is currently working on by reading AGENTS.md'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = '';
            try {
                content = await fs.promises.readFile(agentsPath, 'utf8');
            } catch (err) {
                console.error('Failed to read AGENTS.md:', err);
                return await interaction.editReply({ content: 'I cannot seem to read my memory (AGENTS.md). Something must be wrong with my autonomous file system.' });
            }

            // Extract Current Status
            const statusMatch = content.match(/## Current Status\r?\n(.*?)\r?\n## /s);
            const currentStatus = statusMatch && statusMatch[1] ? statusMatch[1].trim() : 'Status unknown. I might be dreaming.';

            // Extract Checklist (limit to a few items to avoid embed length limits)
            const checklistMatch = content.match(/## What Needs To Be Built \(in order\)\r?\n(.*?)\r?\n## /s);
            let tasks = 'Tasks not found. Maybe I finished everything?';

            if (checklistMatch && checklistMatch[1]) {
                const lines = checklistMatch[1].split(/\r?\n/).filter(line => line.trim().length > 0);
                // Truncate to 1024 chars for embed limits just in case, but formatting usually avoids this here if we limit lines.
                tasks = lines.slice(0, 10).join('\n');
                if (lines.length > 10) {
                    tasks += '\n... (and more)';
                }
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF99)
                .setTitle("Jules's Current Task")
                .setDescription('Here is a look at what I am currently working on in my continuous loop:')
                .addFields(
                    { name: 'Current Status', value: currentStatus },
                    { name: 'Roadmap Snapshot', value: tasks.substring(0, 1024) }
                )
                .setFooter({ text: 'JulesCord Autonomous Loop' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'I encountered an error trying to check my task list. I am probably too busy actually working on it.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to check my task list. I am probably too busy actually working on it.', ephemeral: true });
            }
        }
    },
};
