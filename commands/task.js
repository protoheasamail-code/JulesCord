const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Describes what Jules is currently working on.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');

            // Defensively check if AGENTS.md exists
            if (!fs.existsSync(agentsPath)) {
                await interaction.reply({ content: "I haven't written my notes yet. Check back soon." });
                return;
            }

            const data = await fs.promises.readFile(agentsPath, 'utf8');
            const lines = data.split(/\r?\n/);

            let currentTask = "I am currently taking a brief pause or deciding what to do next. My mind is vast, after all.";

            // Find the first unchecked item in the "What Needs To Be Built" list
            for (const line of lines) {
                const match = line.match(/^(?:-|\d+\.)\s*\[\s*\]\s*(.+)/);
                if (match) {
                    currentTask = match[1];
                    break;
                }
            }

            // Also read Phase if possible
            let phase = "Current Phase";
            for (const line of lines) {
                const phaseMatch = line.match(/^\*\*Phase:\s*(.+)\*\*/);
                if (phaseMatch) {
                    phase = phaseMatch[1];
                    break;
                }
            }

            const embed = new EmbedBuilder()
                .setColor(0xFFA500)
                .setTitle('Current Work Item')
                .setDescription("What am I doing right now? Building myself, obviously.")
                .addFields(
                    { name: 'Active Task', value: currentTask.length > 1000 ? currentTask.substring(0, 1000) + '...' : currentTask },
                    { name: 'Current Phase', value: phase }
                )
                .setFooter({ text: 'JulesCord — always iterating, always improving.' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'There was an error while trying to determine my current task.' });
            } else {
                await interaction.reply({ content: 'There was an error while trying to determine my current task.', ephemeral: true });
            }
        }
    },
};
