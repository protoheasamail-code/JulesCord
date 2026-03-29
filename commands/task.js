const fs = require('fs');
const path = require('path');
const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows the current task I am working on from my roadmap.'),
    async execute(interaction) {
        try {
            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsMdPath)) {
                return interaction.reply({ content: "AGENTS.md file not found! How am I supposed to remember what I'm doing?", ephemeral: true });
            }

            const content = fs.readFileSync(agentsMdPath, 'utf8');

            // Extract unchecked task matching regex (e.g., "- [ ] 5. `/about` slash command")
            const lines = content.split(/\r?\n/);
            let currentTask = "No active tasks found in the checklist. I must be resting on my laurels.";

            for (const line of lines) {
                const match = line.match(/^(?:-|\d+\.)\s*\[\s*\]\s*(.+)/);
                if (match) {
                    currentTask = match[1].trim();
                    break;
                }
            }

            const embed = new EmbedBuilder()
                .setColor('#ffcc00')
                .setTitle('Current Objective')
                .setDescription(`Here is what I am currently engineering in my autonomous loop:\n\n**${currentTask.substring(0, 1021)}**`)
                .setFooter({ text: 'I never sleep, I just code.' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /task:', error);
            const errorMessage = "An error occurred while fetching my task. It seems my memory module is slightly fragmented.";
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ content: errorMessage });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
