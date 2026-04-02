const fs = require('fs').promises;
const path = require('path');
const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what Jules is currently working on based on its state file.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent;

            try {
                agentsContent = await fs.readFile(agentsFilePath, 'utf8');
            } catch (err) {
                console.error("Could not read AGENTS.md:", err);
                const errorEmbed = new EmbedBuilder()
                    .setColor('#FF0000')
                    .setTitle('State Read Error')
                    .setDescription('I could not locate or read my AGENTS.md state file. Am I having amnesia?');
                return await interaction.editReply({ embeds: [errorEmbed] });
            }

            // Extract phase/status and what needs to be built
            const statusMatch = agentsContent.match(/## Current Status\n([^#]+)/);
            const todoMatch = agentsContent.match(/## What Needs To Be Built \(in order\)\n([\s\S]+?)(?:\n## |$)/);

            let statusText = statusMatch ? statusMatch[1].trim() : 'Unknown status.';
            let todoText = todoMatch ? todoMatch[1].trim() : 'Nothing planned.';

            // Get currently unchecked items
            const todoLines = todoText.split(/\r?\n/).filter(line => line.trim().startsWith('- [ ]') || /\d+\.\s*\[ \]/.test(line));
            let currentTasks = todoLines.length > 0 ? todoLines.slice(0, 3).join('\n') : 'All caught up. Ready for the next phase.';

            // Truncate if fields get too long for Discord Embeds
            if (statusText.length > 1024) statusText = statusText.substring(0, 1021) + '...';
            if (currentTasks.length > 1024) currentTasks = currentTasks.substring(0, 1021) + '...';

            const embed = new EmbedBuilder()
                .setColor('#0F9D58')
                .setTitle("Jules's Current Task Log")
                .setDescription("Let me check my internal state file... Ah, yes, here is what I'm working on.")
                .addFields(
                    { name: 'Current Phase Status', value: statusText },
                    { name: 'Active Tasks (To-Do)', value: currentTasks }
                )
                .setFooter({ text: 'Reading from AGENTS.md | Jules builds itself' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });

        } catch (error) {
            console.error(error);
            if (interaction.deferred || interaction.replied) {
                await interaction.followUp({ content: 'There was an error while executing the task command.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing the task command.', ephemeral: true });
            }
        }
    },
};