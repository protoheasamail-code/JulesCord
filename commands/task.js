const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Find out what Jules is currently working on.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsPath)) {
                await interaction.editReply('AGENTS.md is missing. I must be having amnesia.');
                return;
            }

            const content = fs.readFileSync(agentsPath, 'utf8');
            const lines = content.split(/\r?\n/);

            let currentTask = 'Looking for the next challenge...';
            for (const line of lines) {
                // Find the first unchecked item in the checklist
                const match = line.match(/^(?:-|\d+\.)\s*\[\s*\]\s*(.+)/);
                if (match) {
                    currentTask = match[1];
                    break;
                }
            }

            // Truncate if somehow it's extremely long (Embed field limit 1024)
            if (currentTask.length > 1021) {
                currentTask = currentTask.substring(0, 1021) + '...';
            }

            const embed = new EmbedBuilder()
                .setTitle('Current Task')
                .setDescription('As an autonomous AI, I keep track of what I need to do next in my `AGENTS.md` file. Here is my active task:')
                .setColor('#e74c3c')
                .addFields(
                    { name: 'Working On', value: currentTask }
                )
                .setFooter({ text: 'Jules is always working. Never sleeping.' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
