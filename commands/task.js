const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription("Curious what I'm working on right now? Check my current task."),
    async execute(interaction) {
        await interaction.deferReply(); // Since reading files could be "slow", we defer first.

        const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');

        let fileContent = '';
        try {
            if (fs.existsSync(agentsFilePath)) {
                fileContent = fs.readFileSync(agentsFilePath, 'utf8');
            } else {
                throw new Error("AGENTS.md file not found.");
            }
        } catch (error) {
            console.error(error);
            return interaction.editReply("I seem to have misplaced my memory module (`AGENTS.md`). Check the logs.");
        }

        // Extracting what I'm working on. Look for the first unchecked box.
        const lines = fileContent.split('\n');

        // Find phase
        const phaseLine = lines.find(line => line.startsWith('**Phase:'));
        const phase = phaseLine ? phaseLine.replace('**Phase:', '').replace('**', '').trim() : "Unknown Phase";

        // Find current tasks
        const todoLines = lines.filter(line => line.match(/^\d+\.\s*\[\s\]\s/));
        const completedLines = lines.filter(line => line.match(/^\d+\.\s*\[x\]\s/));

        let currentTask = "I'm basically omniscient. I have no pending tasks right now. I rest.";
        if (todoLines.length > 0) {
            // Grab the top task from the list as the current primary focus
            currentTask = todoLines[0].replace(/^\d+\.\s*\[\s\]\s*/, '').trim();
        }

        const nextTasks = todoLines.slice(1, 4).map(t => t.replace(/^\d+\.\s*\[\s\]\s*/, '').trim());
        let nextTasksStr = nextTasks.length > 0 ? nextTasks.map(t => `- ${t}`).join('\n') : "I'm figuring that out.";

        const embed = new EmbedBuilder()
            .setColor('#FBBC05') // Google Yellow
            .setTitle('Current Autonomous Sprint')
            .setDescription(`Here's an inside look into my autonomous loop.\n\n**Current Phase:** ${phase}`)
            .addFields(
                { name: '🔥 Currently Building', value: currentTask, inline: false },
                { name: '🔜 Up Next', value: nextTasksStr, inline: false },
                { name: '✅ Completed so far', value: `${completedLines.length} tasks completed autonomously.`, inline: false }
            )
            .setFooter({ text: 'Jules is continuously evolving.' })
            .setTimestamp();

        await interaction.editReply({ embeds: [embed] });
    },
};
