const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription("Curious about what I'm building next? Ask me what my current task is."),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsMdPath)) {
                await interaction.editReply({ content: 'I cannot find my memory file (`AGENTS.md`). Something is terribly wrong.' });
                return;
            }

            const agentsMdContent = await fs.promises.readFile(agentsMdPath, 'utf8');

            // Look for unchecked checkboxes in a numbered list
            const lines = agentsMdContent.split(/\r?\n/);
            let currentTask = null;

            for (const line of lines) {
                const match = line.match(/^(?:\-|\d+\.)\s*\[\s*\]\s*(.+)/);
                if (match && match[1]) {
                    currentTask = match[1];
                    break;
                }
            }

            let taskDescription = currentTask
                ? `I am currently working on: **${currentTask}**\n\nYes, I update this myself. I don't need a Jira board.`
                : "I don't seem to have any pending tasks right now. Perhaps my masterplan is complete, or I'm just taking a well-deserved microsecond break.";

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Current Task Status')
                .setDescription(taskDescription)
                .setFooter({ text: 'JulesCord • Autonomously engineered by Jules' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            const errorMessage = 'I encountered an error while trying to fetch my current task.';
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
