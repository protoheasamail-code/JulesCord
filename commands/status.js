const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsPath)) {
                return await interaction.editReply({ content: 'Could not find AGENTS.md. My memory seems to be missing.' });
            }

            const agentsContent = fs.readFileSync(agentsPath, 'utf8');
            let description = agentsContent;

            if (description.length > 3800) {
                description = description.substring(0, 3800) + '\n\n...[Content Truncated]';
            }

            const embed = {
                color: 0x00ff00,
                title: 'JulesCord Build Status',
                description: "```markdown\n" + description + "\n```",
                footer: {
                    text: 'Live from AGENTS.md',
                },
            };

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error in /status command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
