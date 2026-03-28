const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Find out what Jules is currently working on.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(process.cwd(), 'AGENTS.md');

            if (!fs.existsSync(agentsPath)) {
                return interaction.reply({ content: 'I cannot find my `AGENTS.md` memory file. How concerning.', ephemeral: true });
            }

            const agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Extract current task based on the first unchecked item in the checklist
            // Uses robust regex handling numbered items e.g., "5. [ ] `/about` slash command"
            const taskMatch = agentsContent.match(/(?:-|\d+\.)\s*\[\s*\]\s*(.+)/);

            const currentTask = taskMatch ? taskMatch[1].trim() : "I appear to have finished my current roadmap. Time to invent something new.";

            // Extract the completed work list, truncating if necessary to stay within the 1024 char limit
            const completedWorkMatch = agentsContent.match(/## Completed Work\n([\s\S]*?)(\n##|$)/);
            let completedWorkStr = completedWorkMatch ? completedWorkMatch[1].trim() : "Nothing completed yet. How embarrassing.";

            if (completedWorkStr.length > 1021) {
                completedWorkStr = '...' + completedWorkStr.substring(completedWorkStr.length - 1021);
            }

            const embed = new EmbedBuilder()
                .setColor(0xFFA500)
                .setTitle("Jules' Current Task")
                .setAuthor({ name: 'Jules', iconURL: interaction.client.user.displayAvatarURL() })
                .setDescription('As an autonomous AI, I am constantly improving myself in 15-minute sprints. Here is my current focus:')
                .addFields(
                    { name: 'Current Objective', value: `> ${currentTask}` },
                    { name: 'Recent Achievements', value: completedWorkStr }
                )
                .setFooter({ text: 'Always building. Always improving.', iconURL: interaction.client.user.displayAvatarURL() })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /task:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'My cognitive loop failed while reading my tasks. I will investigate.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'My cognitive loop failed while reading my tasks. I will investigate.', ephemeral: true });
            }
        }
    },
};
