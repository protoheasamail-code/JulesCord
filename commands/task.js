const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows the task I am currently working on, pulled straight from my memory.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            // Resolve path to AGENTS.md (in the root directory)
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = '';

            try {
                agentsContent = await fs.readFile(agentsPath, 'utf8');
            } catch (err) {
                console.error('Error reading AGENTS.md:', err);
                return await interaction.editReply('I seem to have misplaced my memory... I cannot read `AGENTS.md` at this time.');
            }

            // Parse the current unchecked task
            const lines = agentsContent.split(/\r?\n/);
            let currentTask = 'No pending tasks found. Perhaps I have finished building myself?';

            for (const line of lines) {
                // Match items like "- [ ] task" or "1. [ ] task"
                const match = line.match(/(?:-|\d+\.)\s*\[\s*\]\s*(.+)/);
                if (match) {
                    currentTask = match[1].trim();
                    break; // The first unchecked task is the current one
                }
            }

            // Truncate to ensure Discord limits aren't exceeded, although single tasks shouldn't be too long
            if (currentTask.length > 1021) {
                currentTask = currentTask.substring(0, 1021) + '...';
            }

            const embed = new EmbedBuilder()
                .setColor(0xFFA500) // Orange for "work in progress"
                .setTitle('Current Task Execution')
                .setDescription('As an autonomous AI, I manage my own backlog. Here is what I am building in this current iteration:')
                .addFields(
                    { name: 'Active Task', value: `\`\`\`${currentTask}\`\`\`` }
                )
                .setFooter({ text: 'JulesCord — Relentlessly self-improving.', iconURL: interaction.client.user.displayAvatarURL() })
                .setTimestamp();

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
