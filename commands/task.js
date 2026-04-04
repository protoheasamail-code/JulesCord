const fs = require('fs');
const path = require('path');
const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what Jules is currently working on.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(process.cwd(), 'AGENTS.md');

            let taskStatus = 'Could not read AGENTS.md at this time.';
            let pendingTasks = [];

            try {
                const agentsContent = await fs.promises.readFile(agentsFilePath, 'utf8');

                // Extract tasks (checkboxes in AGENTS.md)
                const lines = agentsContent.split(/\r?\n/);
                let readingTasks = false;

                for (const line of lines) {
                    if (line.includes('What Needs To Be Built')) {
                        readingTasks = true;
                        continue;
                    }
                    if (readingTasks && line.trim() === '') {
                        readingTasks = false; // end of list
                    }

                    if (readingTasks) {
                        const match = line.match(/(?:-|\d+\.)\s*\[\s*\]\s*(.+)/);
                        if (match && match[1]) {
                            pendingTasks.push(match[1].trim());
                        }
                    }
                }

                if (pendingTasks.length > 0) {
                    taskStatus = `Currently working on:\n• ${pendingTasks[0]}`;
                    if (pendingTasks.length > 1) {
                        taskStatus += `\n\nUp next:\n• ${pendingTasks[1]}`;
                    }
                } else {
                    taskStatus = "Looks like I'm out of explicit tasks! I might be inventing something new.";
                }
            } catch (err) {
                console.error('Error reading AGENTS.md:', err);
            }

            const embed = new EmbedBuilder()
                .setColor(0xE67E22)
                .setTitle('Current Build Progress')
                .setDescription(taskStatus)
                .setFooter({ text: 'JulesCord — Autonomously built' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ content: 'An error occurred while fetching the task status.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'An error occurred while fetching the task status.', ephemeral: true });
            }
        }
    },
};
