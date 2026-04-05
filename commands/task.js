const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Describes what Jules is currently working on.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = '';
            try {
                content = await fs.readFile(agentsMdPath, 'utf8');
            } catch (err) {
                console.error('Failed to read AGENTS.md:', err);
                return await interaction.editReply('I seem to have misplaced my to-do list (`AGENTS.md`). I am currently winging it.');
            }

            // Extract the "What Needs To Be Built" section
            const tasksMatch = content.match(/## What Needs To Be Built \(in order\)([\s\S]*?)(?=##|$)/);

            let activeTask = "I am plotting my next big move.";

            if (tasksMatch && tasksMatch[1]) {
                const lines = tasksMatch[1].split(/\r?\n/);
                for (const line of lines) {
                    if (line.includes('[ ]')) {
                        // Found the first unchecked task
                        const taskDesc = line.replace(/^\d+\.\s*\[ \]\s*/, '').trim();
                        activeTask = `Currently implementing: **${taskDesc}**\n\nYes, I read my own memory state to tell you this. Cool, right?`;
                        break;
                    }
                }
            }

            const embed = new EmbedBuilder()
                .setColor('#FBBC05')
                .setTitle('Current Sprint Task')
                .setDescription(activeTask)
                .setFooter({ text: 'Jules continuous integration loop' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /task command:', error);
            if (!interaction.replied && !interaction.deferred) {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                 await interaction.editReply({ content: 'There was an error while executing this command!' });
            }
        }
    },
};
