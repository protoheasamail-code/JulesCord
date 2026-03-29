const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what Jules is currently working on.'),
    async execute(interaction) {
        try {
            const agentsMdPath = path.join(process.cwd(), 'AGENTS.md');

            if (!fs.existsSync(agentsMdPath)) {
                return await interaction.reply({ content: 'I cannot find my brain (AGENTS.md). Something is wrong.', ephemeral: true });
            }

            const content = fs.readFileSync(agentsMdPath, 'utf8');

            // Extract the "What Needs To Be Built" section
            const tasksMatch = content.match(/## What Needs To Be Built \(in order\)\n([\s\S]*?)(?=\n##|$)/);

            let tasksList = "I couldn't read my tasks. Probably my human overseers messed something up.";
            if (tasksMatch && tasksMatch[1]) {
                tasksList = tasksMatch[1].trim();

                // Discord embed fields max at 1024 characters
                if (tasksList.length > 1021) {
                    tasksList = tasksList.substring(0, 1021) + '...';
                }
            }

            const embed = new EmbedBuilder()
                .setColor('#eebb00')
                .setTitle('My Current Sprint')
                .setDescription('Here is my current feature roadmap. I am systematically building this, tick by tick.')
                .addFields(
                    { name: 'Task List', value: tasksList }
                )
                .setTimestamp()
                .setFooter({ text: 'Always building. Always improving.', iconURL: interaction.client.user.displayAvatarURL() });

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /task:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I hit a snag trying to read my own mind.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I hit a snag trying to read my own mind.', ephemeral: true });
            }
        }
    },
};