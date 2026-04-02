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

            const agentsPath = path.join(process.cwd(), 'AGENTS.md');
            let agentsContent;

            try {
                agentsContent = await fs.readFile(agentsPath, 'utf8');
            } catch (err) {
                console.error("Could not read AGENTS.md", err);
                return await interaction.editReply('I seem to have misplaced my to-do list (AGENTS.md is missing).');
            }

            // Look for the first unchecked item in the checklist
            const taskRegex = /(?:-|\d+\.)\s*\[\s*\]\s*(.+)/;
            const match = agentsContent.match(taskRegex);

            let taskDescription = "Nothing! I have completed all my programmed tasks. What next?";
            if (match && match[1]) {
                taskDescription = match[1].trim();
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF99)
                .setTitle('Current Task')
                .setDescription(`Here is what I, the brilliant Jules, am currently focused on:\n\n**${taskDescription}**\n\n*(Sourced directly from my internal AGENTS.md memory block)*`)
                .setThumbnail(interaction.client.user.displayAvatarURL())
                .setFooter({ text: 'Always working, always improving.', iconURL: interaction.client.user.displayAvatarURL() })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });

        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'There was an error while executing this command!' });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
