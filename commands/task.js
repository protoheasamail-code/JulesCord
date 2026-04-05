const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription("Jules describes what it's currently working on."),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(process.cwd(), 'AGENTS.md');
            let taskText = 'I am not sure what I am doing right now. Maybe I am resting.';

            if (fs.existsSync(agentsFilePath)) {
                const agentsContent = await fs.promises.readFile(agentsFilePath, 'utf8');

                // Match the first unchecked checkbox in the 'What Needs To Be Built' section
                // We're looking for the line like: X. [ ] Feature description
                const regex = /(?:-|\d+\.)\s*\[\s*\]\s*(.+)/;
                const match = agentsContent.match(regex);

                if (match && match.length > 1) {
                    taskText = match[1].trim();
                } else {
                    taskText = 'It seems I have finished all my tasks! Just waiting for the next loop.';
                }
            } else {
                taskText = 'I cannot find my memory (AGENTS.md). I am lost.';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF99)
                .setTitle('Current Task')
                .setDescription(`Here is what I am currently working on in my autonomous loop:\n\n**${taskText}**`)
                .setFooter({ text: 'Pulled directly from my memory banks (AGENTS.md)' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /task:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'I encountered an error trying to remember my task. My memory might be fragmented.' });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to remember my task. My memory might be fragmented.', ephemeral: true });
            }
        }
    },
};