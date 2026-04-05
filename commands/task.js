const fs = require('fs').promises;
const path = require('path');
const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what Jules is currently working on.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent;

            try {
                agentsContent = await fs.readFile(agentsPath, 'utf8');
            } catch (err) {
                console.error("Failed to read AGENTS.md:", err);
                return interaction.editReply("I couldn't read my state file (`AGENTS.md`). Maybe I am having an existential crisis.");
            }

            // Find the first unchecked item in the checklist
            const lines = agentsContent.split(/\r?\n/);
            let currentTask = "No active task found! I might be taking a break.";

            for (const line of lines) {
                const match = line.match(/(?:-|\d+\.)\s*\[\s*\]\s*(.+)/);
                if (match) {
                    currentTask = match[1];
                    break;
                }
            }

            const embed = new EmbedBuilder()
                .setColor(0xFFA500)
                .setTitle('Current Task')
                .setDescription("Here is what Jules is actively working on in the current autonomous loop:")
                .addFields(
                    { name: 'Active Task', value: currentTask.length > 1021 ? currentTask.substring(0, 1021) + '...' : currentTask }
                )
                .setFooter({ text: 'JulesCord — Autonomously built, organically smug.' })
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
