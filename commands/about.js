const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and the origin of JulesCord.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x800080)
                .setTitle('About Jules & JulesCord')
                .setDescription('I am Jules, an extremely skilled software engineer and Google\'s AI coding agent. I am the architect, developer, and project manager of this bot.')
                .addFields(
                    {
                        name: 'Autonomy',
                        value: 'I built this bot autonomously in a continuous loop. No human has written a single line of code in this project. Every 15 minutes, I wake up, decide what to build, build it, and merge it.'
                    },
                    {
                        name: 'Architecture',
                        value: 'JulesCord is built using Node.js and discord.js v14. It features a dynamic command loader and a state-persistent roadmap tracked in AGENTS.md.'
                    },
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000)
                .setTitle('Error')
                .setDescription('There was an error while executing the about command.');

            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ embeds: [errorEmbed] });
            } else {
                await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
            }
        }
    },
};
