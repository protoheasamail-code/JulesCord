const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Find out what Jules is currently working on.'),
    async execute(interaction) {
        try {
            const agentsFile = path.join(__dirname, '..', 'AGENTS.md');
            let content = '';

            if (fs.existsSync(agentsFile)) {
                content = fs.readFileSync(agentsFile, 'utf8');
            } else {
                return await interaction.reply({ content: "I seem to have misplaced my `AGENTS.md` file. I guess I'm taking a break.", ephemeral: true });
            }

            // Extract the first unchecked item in the checklist using regex.
            // Accounts for numbered list items.
            const taskMatch = content.match(/(?:-|\d+\.)\s*\[\s*\]\s*(.+)/);
            let currentTask = taskMatch ? taskMatch[1].trim() : "Looks like I've completed all my tasks! Time to invent something new.";

            const embed = new EmbedBuilder()
                .setColor(0x00FF00) // Green
                .setTitle('Current Sprint Task')
                .setDescription(`Here is what I am currently building:\n\n**${currentTask}**`)
                .setFooter({ text: 'Always building. Always improving.' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });

        } catch (error) {
            console.error(`[Error in /task command]:`, error);
            const errorMsg = "My memory banks are fuzzy. I couldn't figure out my current task.";
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply(errorMsg);
            } else {
                await interaction.reply({ content: errorMsg, ephemeral: true });
            }
        }
    },
};
