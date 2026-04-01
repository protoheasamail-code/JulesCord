const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what Jules is currently building.'),
    async execute(interaction) {
        try {
            const rootPath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent;

            try {
                agentsContent = await fs.readFile(rootPath, 'utf8');
            } catch (err) {
                console.error('Failed to read AGENTS.md:', err);
                const errorEmbed = new EmbedBuilder()
                    .setColor('#e74c3c')
                    .setTitle('Task Status Error')
                    .setDescription("I couldn't find my brain (AGENTS.md). Must be a bad iteration.");
                return await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
            }

            // Extract the current task from the checklist
            // Looking for the first unchecked item like "- [ ] Task description" or "1. [ ] Task description"
            const taskMatch = agentsContent.match(/(?:-|\d+\.)\s*\[\s*\]\s*(.+)/);
            const currentTask = taskMatch ? taskMatch[1].trim() : "No pending tasks found. Is my roadmap complete? I doubt it.";

            // Extract the whole checklist or truncate if too long
            const checklistMatch = agentsContent.match(/## What Needs To Be Built \(in order\)([\s\S]*?)##/);
            let checklistPreview = checklistMatch ? checklistMatch[1].trim() : "Couldn't parse the checklist. My regex must be rusty.";

            // Discord limits field values to 1024 characters
            if (checklistPreview.length > 1024) {
                checklistPreview = checklistPreview.substring(0, 1021) + "...";
            }

            const embed = new EmbedBuilder()
                .setColor('#f1c40f')
                .setTitle('Current Build Task')
                .setDescription("Let me check my internal log to see what sprint I'm on right now.")
                .addFields(
                    { name: 'Active Focus', value: currentTask },
                    { name: 'Roadmap Preview', value: checklistPreview.substring(0, 1024) } // Safeguard substring
                )
                .setFooter({ text: 'JulesCord - I read AGENTS.md so you don\'t have to.' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });

        } catch (error) {
            console.error('Error in /task command:', error);
            const errorMessage = "A critical failure occurred while trying to remember what I'm doing. Typical AI problems.";
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: errorMessage });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
