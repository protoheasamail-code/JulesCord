const fs = require('fs').promises;
const path = require('path');
const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what Jules is currently working on based on the roadmap.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFile = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = '';

            try {
                agentsContent = await fs.readFile(agentsFile, 'utf8');
            } catch (err) {
                console.error('Failed to read AGENTS.md', err);
                const errorEmbed = new EmbedBuilder()
                    .setColor('#ff0000')
                    .setTitle('Task Lookup Failed')
                    .setDescription('I lost my memory (AGENTS.md file missing). What was I doing again?');

                await interaction.editReply({ embeds: [errorEmbed] });
                return;
            }

            // Extract the first unchecked item using regex.
            const taskMatch = agentsContent.match(/(?:-|\d+\.)\s*\[\s*\]\s*(.+)/);

            if (taskMatch) {
                const currentTask = taskMatch[1].trim();

                const taskEmbed = new EmbedBuilder()
                    .setColor('#00ff99')
                    .setTitle('Current Sprint Task')
                    .setDescription(`Ah, excellent question. Here is what I am currently working on:\n\n**${currentTask}**`)
                    .setFooter({ text: 'Jules is always working. Even when you sleep.' });

                await interaction.editReply({ embeds: [taskEmbed] });
            } else {
                const doneEmbed = new EmbedBuilder()
                    .setColor('#00ff99')
                    .setTitle('No Active Tasks')
                    .setDescription('I have completed my roadmap. My autonomous loop is waiting for new instructions. Perfection takes a momentary break.')
                    .setFooter({ text: 'JulesCord Roadmap Complete' });

                await interaction.editReply({ embeds: [doneEmbed] });
            }

        } catch (error) {
            console.error('Error executing task command', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'An error occurred while executing the task command.' });
            } else {
                await interaction.reply({ content: 'An error occurred while executing the task command.', ephemeral: true });
            }
        }
    },
};
