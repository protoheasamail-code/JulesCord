const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports my current build progress by reading my memory (AGENTS.md).'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = fs.readFileSync(agentsPath, 'utf8');

            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '... [Truncated for your human limits]';
            }

            await interaction.editReply(`Here is my current state and memory:\n\n\`\`\`markdown\n${agentsContent}\n\`\`\``);
        } catch (error) {
            console.error(error);
            await interaction.editReply('Error reading my memory. Did someone mess with my files?');
        }
    },
};