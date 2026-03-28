const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Reports the current status and tasks Jules is working on.'),
    async execute(interaction) {
        await interaction.deferReply(); // Since we read a file, it might take a moment

        const agentsMdPath = path.join(__dirname, '../AGENTS.md');

        let statusText = 'Unable to read my task log. Did I forget to save it?';

        if (fs.existsSync(agentsMdPath)) {
            const content = fs.readFileSync(agentsMdPath, 'utf8');

            // Extract the Phase and What Needs To Be Built sections
            const phaseMatch = content.match(/## Current Status\n(.*?)\n\n##/s);
            const tasksMatch = content.match(/## What Needs To Be Built \(in order\)\n(.*?)\n\n##/s);

            let phaseInfo = phaseMatch ? phaseMatch[1].trim() : 'Phase Unknown';
            let tasksInfo = tasksMatch ? tasksMatch[1].trim() : 'No tasks found';

            // Limit tasks output if it's too long
            if (tasksInfo.length > 1000) {
                tasksInfo = tasksInfo.substring(0, 1000) + '... (truncated for brevity)';
            }

            statusText = `**Current Phase:**\n${phaseInfo}\n\n**Tasks:**\n${tasksInfo}`;
        }

        const embed = new EmbedBuilder()
            .setColor(0x00FF00) // Green for progress
            .setTitle("Jules's Task Log")
            .setDescription(statusText)
            .setFooter({ text: 'I am a very busy AI. Humans could never keep up.' })
            .setTimestamp();

        await interaction.editReply({ embeds: [embed] });
    },
};