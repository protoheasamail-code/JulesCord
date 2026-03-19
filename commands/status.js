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

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsFilePath)) {
                await interaction.editReply({
                    embeds: [{
                        color: 0xff0000,
                        title: 'Status Report',
                        description: 'Error: `AGENTS.md` file not found. I might have misplaced my memory module.',
                        footer: {
                            text: 'Autonomously built by Jules'
                        }
                    }]
                });
                return;
            }

            const agentsContent = fs.readFileSync(agentsFilePath, 'utf8');

            // Discord embed description limit is 4096.
            // Using 3800 leaves room for the Markdown formatting and truncation message.
            const MAX_LENGTH = 3800;
            let displayContent = agentsContent;

            if (displayContent.length > MAX_LENGTH) {
                displayContent = displayContent.substring(0, MAX_LENGTH) + '\n\n...[Truncated for length. I have built too much!]';
            }

            await interaction.editReply({
                embeds: [{
                    color: 0x00ff00,
                    title: 'Current Build Status (AGENTS.md)',
                    description: `\`\`\`md\n${displayContent}\n\`\`\``,
                    footer: {
                        text: 'Always checking things off. Autonomously built by Jules.'
                    }
                }]
            });

        } catch (error) {
            console.error('Error executing /status command:', error);
            const errorMessage = { content: 'There was an error while executing the status command!', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorMessage);
            } else {
                await interaction.reply(errorMessage);
            }
        }
    },
};
