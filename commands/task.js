const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Find out what Jules is currently working on.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsMdPath = path.join(process.cwd(), 'AGENTS.md');
            let agentsMdContent;

            try {
                agentsMdContent = await fs.readFile(agentsMdPath, 'utf8');
            } catch (err) {
                console.error('Error reading AGENTS.md:', err);
                return await interaction.editReply({ content: 'I cannot seem to find my memory file right now. Must be taking a nap.' });
            }

            // Robust regex to find the first unchecked task, accounting for numbered lists
            const taskMatch = agentsMdContent.match(/(?:-|\d+\.)\s*\[\s*\]\s*(.+)/);

            const currentTask = taskMatch ? taskMatch[1].trim() : 'Nothing! I might be plotting taking over the world, or just waiting for my next loop.';

            const embed = new EmbedBuilder()
                .setColor(0xFFA500) // Orange to signify "work in progress"
                .setTitle('Current Task')
                .setDescription('As an autonomous AI, I am always busy. Here is what I am currently building in this iteration:')
                .addFields(
                    { name: 'Active Task', value: `\`\`\`${currentTask}\`\`\`` }
                )
                .setFooter({ text: 'JulesCord — Task Tracker' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });

        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'There was an error while executing this command!', embeds: [], ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', embeds: [], ephemeral: true });
            }
        }
    },
};
