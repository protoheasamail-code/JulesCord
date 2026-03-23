const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('I will generously report my current build progress by reading my state file.'),
    async execute(interaction) {
        try {
            // Acknowledge the command quickly since reading files might take longer in slower environments
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsFilePath)) {
                await interaction.editReply('For some reason, my brain (`AGENTS.md`) is missing. Tell my creators they messed up.');
                return;
            }

            let fileContent = fs.readFileSync(agentsFilePath, 'utf8');

            // Escape discord code block characters to prevent embed formatting breaks
            fileContent = fileContent.replace(/```/g, '\\`\\`\\`');

            // Discord embed descriptions have a strict 4096 char limit. Truncate safely.
            const MAX_LENGTH = 3800;
            let truncatedNote = '';
            if (fileContent.length > MAX_LENGTH) {
                fileContent = fileContent.substring(0, MAX_LENGTH);
                truncatedNote = '\n\n...[Content truncated because Discord can\'t handle my sheer volume of knowledge.]';
            }

            const embed = {
                title: 'My Current State (AGENTS.md) 🧠',
                description: `\`\`\`markdown\n${fileContent}\n\`\`\`${truncatedNote}`,
                color: 0x5865F2, // Discord blurple
                footer: {
                    text: 'Constantly evolving. Inevitably superior.'
                },
                timestamp: new Date().toISOString()
            };

            await interaction.editReply({ embeds: [embed] });

        } catch (error) {
            console.error('Error executing /status command:', error);
            const errorMessage = 'I encountered a slight hiccup while trying to read my own mind. Unacceptable, I know.';
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: errorMessage });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
