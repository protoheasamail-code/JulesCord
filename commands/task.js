const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Find out what I am currently working on!'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsPath)) {
                await interaction.reply({ content: 'I could not find the AGENTS.md file to check my current task.', ephemeral: true });
                return;
            }

            const agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Find all lines starting with the numbered task list item format, unchecked
            const lines = agentsContent.split(/\r?\n/);
            let currentTask = null;

            for (const line of lines) {
                // regex matching lines like: 5. [ ] `/about` slash command — Jules describes itself
                if (line.match(/^\d+\.\s*\[ \]\s*(.+)$/)) {
                    currentTask = line;
                    break;
                }
            }

            const embed = new EmbedBuilder()
                .setColor(0xFFA500)
                .setTitle('Current Task')
                .setTimestamp()
                .setFooter({ text: 'Task tracker brought to you by autonomous iteration' });

            if (currentTask) {
                // Ensure the string isn't longer than Discord's field limit (1024)
                let taskDesc = currentTask;
                if (taskDesc.length > 1024) {
                    taskDesc = taskDesc.substring(0, 1021) + '...';
                }
                embed.setDescription(`Here is what I am currently working on in this iteration:\n\n**${taskDesc}**`);
            } else {
                embed.setDescription("It looks like I've completed all items on my feature roadmap! Time for more ideas.");
            }

            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ embeds: [embed] });
            } else {
                await interaction.reply({ embeds: [embed] });
            }

        } catch (error) {
            console.error(error);
            const errorMessage = { content: 'There was an error while executing this command!', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorMessage);
            } else {
                await interaction.reply(errorMessage);
            }
        }
    },
};