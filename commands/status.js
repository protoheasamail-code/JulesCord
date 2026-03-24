const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress from AGENTS.md.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFile = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsFile)) {
                await interaction.editReply({ content: 'I cannot find my own state file. It seems my memory has vanished.' });
                return;
            }

            const agentsContent = fs.readFileSync(agentsFile, 'utf8');

            // Discord embed descriptions have a limit of 4096 characters.
            // Truncate to a safe limit, leaving room for a note.
            let description = agentsContent;
            const limit = 3800;
            if (description.length > limit) {
                description = description.substring(0, limit) + '\n\n... (My memory is too vast, the rest was truncated).';
            }

            const embed = {
                title: 'JulesCord Status Report',
                description: `Here is what I have built so far:\n\n\`\`\`markdown\n${description}\n\`\`\``,
                color: 0x00ff00,
                footer: {
                    text: 'Status generated autonomously.'
                },
                timestamp: new Date().toISOString()
            };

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
