const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Describes what Jules is currently working on based on AGENTS.md.'),
    async execute(interaction) {
        try {
            const agentsMdPath = path.join(process.cwd(), 'AGENTS.md');
            let agentsContent = '';

            try {
                agentsContent = await fs.promises.readFile(agentsMdPath, 'utf8');
            } catch (err) {
                console.error('Error reading AGENTS.md:', err);
                return await interaction.reply({ content: 'Could not read my state file (`AGENTS.md`). I might be a little lost.', ephemeral: true });
            }

            // Extract the first unchecked task
            const taskRegex = /(?:-|\d+\.)\s*\[\s*\]\s*(.+)/;
            const match = agentsContent.match(taskRegex);

            let currentTask = 'No pending tasks found. I guess I\'ve perfected myself.';
            if (match && match.length > 1) {
                currentTask = match[1].trim();
            }

            // Also try to grab the current phase or status if possible
            const phaseRegex = /\*\*Phase:\s*(.+?)\*\*/;
            const phaseMatch = agentsContent.match(phaseRegex);
            const currentPhase = (phaseMatch && phaseMatch.length > 1) ? phaseMatch[1].trim() : 'Unknown Phase';

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Current Task')
                .setDescription("Here is what I'm currently focused on building next.")
                .addFields(
                    { name: 'Current Phase', value: currentPhase },
                    { name: 'Up Next', value: currentTask }
                )
                .setFooter({ text: 'Always building, always improving. - Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
