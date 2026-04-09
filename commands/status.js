const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports the current build progress of JulesCord.'),
    async execute(interaction) {
        // Defer reply since reading the file might take a bit of time
        await interaction.deferReply();

        try {
            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = '';

            try {
                agentsContent = await fs.readFile(agentsMdPath, 'utf8');
            } catch (readError) {
                console.error('Error reading AGENTS.md:', readError);
                return interaction.editReply('Failed to read `AGENTS.md`. The autonomy might be offline.');
            }

            // Truncate to avoid exceeding Discord's embed description limit (4096 characters)
            if (agentsContent.length > 4000) {
                agentsContent = agentsContent.substring(0, 4000) + '...\n\n(Truncated due to Discord limits)';
            }

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Build Status')
                .setDescription(agentsContent)
                .setFooter({ text: 'JulesCord — Autonomously updating.', iconURL: interaction.client.user.displayAvatarURL() })
                .setTimestamp();

            await interaction.editReply({ embeds: [statusEmbed] });
        } catch (error) {
            console.error('Error executing /status command:', error);
            await interaction.editReply({ content: 'There was an error while executing this command!' });
        }
    },
};
