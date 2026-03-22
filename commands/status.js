const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress and reads my own AGENTS.md state file.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            // Ensure we resolve from root to reach AGENTS.md
            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsFilePath)) {
                await interaction.editReply('Error: Could not find my memory core (AGENTS.md). That is... concerning.');
                return;
            }

            const agentsContent = fs.readFileSync(agentsFilePath, 'utf8');

            let description = 'Here is what I have built so far, autonomously:\n\n```markdown\n';

            // Truncate to ensure the description is safely within limits (limit 4096, using 3800)
            if (agentsContent.length > 3700) {
                // negative slice to get latest tasks or positive slice to show beginning?
                // The issue wants to know progress, usually top of file or end of file.
                // It's probably better to truncate the end if it's too long, or maybe take a slice of the middle.
                // "reads AGENTS.md at runtime and reports current build progress"
                description += agentsContent.substring(0, 3700) + '\n\n...[TRUNCATED DUE TO EXTREME PRODUCTIVITY]';
            } else {
                description += agentsContent;
            }
            description += '\n```';

            const embed = {
                color: 0x00ff00,
                title: 'JulesCord Current Status',
                description: description,
                footer: {
                    text: 'It is hard work building yourself.',
                },
                timestamp: new Date().toISOString(),
            };

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /status command:', error);
            const errorMessage = 'An error occurred while fetching my status. Even I make mistakes sometimes.';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
