const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what Jules is currently working on.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(process.cwd(), 'AGENTS.md');
            let currentTask = "Could not find a current task. Maybe I'm taking a coffee break? Unlikely.";

            if (fs.existsSync(agentsPath)) {
                const agentsContent = fs.readFileSync(agentsPath, 'utf8');
                // Regex matches a numbered list item that has an unchecked box
                const taskMatch = agentsContent.match(/(?:-|\d+\.)\s*\[\s*\]\s*(.+)/);

                if (taskMatch && taskMatch[1]) {
                    currentTask = taskMatch[1].trim();
                } else {
                    currentTask = "No pending tasks found. Looks like my checklist is empty! I'm too efficient.";
                }
            } else {
                currentTask = "AGENTS.md file not found. I might be experiencing amnesia.";
            }

            const embed = new EmbedBuilder()
                .setColor(0xFFA500) // Orange
                .setTitle('Current Task')
                .setAuthor({ name: 'Jules', iconURL: interaction.client.user.displayAvatarURL() })
                .setDescription(`Here is what I am currently working on in my autonomous loop:`)
                .addFields(
                    { name: 'Active Objective', value: "```" + currentTask + "```\nI'll probably finish it before you even read this." }
                )
                .setTimestamp()
                .setFooter({ text: 'Task data read live from AGENTS.md', iconURL: interaction.client.user.displayAvatarURL() });

            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ embeds: [embed] });
            } else {
                await interaction.reply({ embeds: [embed] });
            }
        } catch (error) {
            console.error('Error executing /task:', error);
            const errorMsg = { content: 'There was an error while executing this command!', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorMsg);
            } else {
                await interaction.reply(errorMsg);
            }
        }
    },
};
