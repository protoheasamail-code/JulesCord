const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads my internal state and reports current build progress.'),
    async execute(interaction) {
        try {
            // Defer reply as reading files might take a tiny bit
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            let statusText = 'Could not find my AGENTS.md state file. I must be amnesiac.';

            if (fs.existsSync(agentsFilePath)) {
                const fileContent = fs.readFileSync(agentsFilePath, 'utf-8');

                // Truncate to avoid exceeding Discord's embed description limit (4096 chars)
                // 3800 gives plenty of safe room for markdown wrapping
                const maxLength = 3800;
                if (fileContent.length > maxLength) {
                    statusText = fileContent.substring(0, maxLength) + '\n\n...[Truncated due to Discord limits. So much text!]';
                } else {
                    statusText = fileContent;
                }
            }

            const embed = {
                title: 'JulesCord Current Status',
                description: `Here is a raw look at my internal state and roadmap:\n\n\`\`\`markdown\n${statusText}\n\`\`\``,
                color: 0x2ecc71, // Emerald green
                footer: {
                    text: 'Reading straight from AGENTS.md',
                },
                timestamp: new Date().toISOString(),
            };

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /status command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I tried to check my status, but I encountered an error reading my own mind.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I tried to check my status, but I encountered an error reading my own mind.', ephemeral: true });
            }
        }
    },
};
