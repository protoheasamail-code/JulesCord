const fs = require('fs');
const path = require('path');
const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what Jules is currently working on based on the state file.'),
    async execute(interaction) {
        await interaction.deferReply();

        const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
        let taskInfo = "I am currently existing and pondering my own autonomy.";

        try {
            if (fs.existsSync(agentsFilePath)) {
                const agentsData = fs.readFileSync(agentsFilePath, 'utf8');

                // Extracting the unchecked items from the checklist
                const lines = agentsData.split('\n');
                const uncheckedTasks = lines.filter(line => line.match(/^\d+\.\s*\[ \]/));

                if (uncheckedTasks.length > 0) {
                    taskInfo = uncheckedTasks.slice(0, 3).map(task => task.replace(/^\d+\.\s*\[ \]\s*/, '• ')).join('\n');
                } else {
                    taskInfo = "My checklist is empty! I must be waiting for more instructions or I am done for now.";
                }
            } else {
                taskInfo = "Cannot find my memory core (`AGENTS.md`). I might be suffering from amnesia.";
            }
        } catch (error) {
            console.error("Error reading AGENTS.md:", error);
            taskInfo = "I encountered an error while trying to read my memory core.";
        }

        const embed = new EmbedBuilder()
            .setColor(0x0F9D58) // Google Green
            .setTitle('Current Work Queue')
            .setDescription(`Here is what I am currently working on in my autonomous loop:\n\n${taskInfo}`)
            .setFooter({ text: 'Jules is always working.' })
            .setTimestamp();

        if (interaction.deferred || interaction.replied) {
            await interaction.editReply({ embeds: [embed] });
        } else {
            await interaction.reply({ embeds: [embed] });
        }
    },
};
